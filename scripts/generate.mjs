// Generates src/generated/messages.ts from the proto files in protos/.
// The files are plain proto2 with flat messages and enums, so a small
// line-based parser is enough and no protobuf toolchain is needed.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const protoDir = join(root, 'protos');
const outFile = join(root, 'src', 'generated', 'messages.ts');

const SCALARS = {
  double: 'number',
  float: 'number',
  int32: 'number',
  uint32: 'number',
  sint32: 'number',
  fixed32: 'number',
  sfixed32: 'number',
  int64: 'number',
  uint64: 'number',
  sint64: 'number',
  fixed64: 'number',
  sfixed64: 'number',
  bool: 'boolean',
  string: 'string',
  bytes: 'string',
};
const LONGS = new Set(['int64', 'uint64', 'sint64', 'fixed64', 'sfixed64']);

const FIELD =
  /^(optional|required|repeated)\s+([\w.]+)\s+(\w+)\s*=\s*(\d+)\s*(?:\[(.*?)\])?\s*;\s*(?:\/\/\s*(.*))?$/;
const ENUM_VALUE = /^(\w+)\s*=\s*(-?\d+)\s*(?:\[.*?\])?\s*;\s*(?:\/\/\s*(.*))?$/;

function parse(source, file) {
  const messages = [];
  const enums = [];
  let doc = [];
  let current = null;
  let inBlockComment = false;

  const lines = source.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();

    if (inBlockComment) {
      const end = line.indexOf('*/');
      const text = (end === -1 ? line : line.slice(0, end)).replace(/^\*+\s?/, '').trim();
      if (text) doc.push(text);
      if (end !== -1) inBlockComment = false;
      continue;
    }
    if (line.startsWith('/*')) {
      const end = line.indexOf('*/');
      const text = line
        .slice(2, end === -1 ? undefined : end)
        .replace(/^\*+\s?/, '')
        .trim();
      doc = text ? [text] : [];
      if (end === -1) inBlockComment = true;
      continue;
    }
    if (line === '') {
      if (!current) doc = [];
      continue;
    }
    if (line.startsWith('//')) {
      if (!current) doc.push(line.replace(/^\/\/+\s?/, '').trim());
      continue;
    }

    if (!current) {
      const open = /^(message|enum)\s+(\w+)\s*\{/.exec(line);
      if (open) {
        current = { kind: open[1], name: open[2], doc: doc.join(' '), members: [] };
        doc = [];
        continue;
      }
      if (/^(syntax|option|import|package)\b/.test(line)) {
        doc = [];
        continue;
      }
      throw new Error(`${file}:${i + 1}: unexpected top-level line: ${line}`);
    }

    if (line.startsWith('}')) {
      (current.kind === 'message' ? messages : enums).push(current);
      current = null;
      doc = [];
      continue;
    }

    if (current.kind === 'message') {
      const m = FIELD.exec(line);
      if (!m) throw new Error(`${file}:${i + 1}: cannot parse field: ${line}`);
      const [, label, type, name, , options, comment] = m;
      const def = options && /default\s*=\s*([\w."-]+)/.exec(options);
      current.members.push({
        label,
        type,
        name,
        default: def ? def[1] : undefined,
        doc: comment ? comment.trim() : '',
      });
    } else {
      const m = ENUM_VALUE.exec(line);
      if (!m) throw new Error(`${file}:${i + 1}: cannot parse enum value: ${line}`);
      current.members.push({ name: m[1], value: Number(m[2]), doc: m[3] ? m[3].trim() : '' });
    }
  }
  if (current) throw new Error(`${file}: unterminated ${current.kind} ${current.name}`);
  return { messages, enums };
}

const files = readdirSync(protoDir)
  .filter(f => f.endsWith('.proto'))
  .sort();
const messages = [];
const enums = [];
for (const file of files) {
  const parsed = parse(readFileSync(join(protoDir, file), 'utf8'), file);
  messages.push(...parsed.messages);
  enums.push(...parsed.enums);
}

const enumByName = new Map(enums.map(e => [e.name, e]));
const messageByName = new Map(messages.map(m => [m.name, m]));
const payloadEnums = ['ProtoPayloadType', 'ProtoOAPayloadType'].map(n => enumByName.get(n));

function payloadTypeOf(message) {
  const field = message.members.find(f => f.name === 'payloadType');
  if (!field || !field.default) return undefined;
  for (const e of payloadEnums) {
    const value = e.members.find(v => v.name === field.default);
    if (value) return value.value;
  }
  throw new Error(`${message.name}: unknown payload type ${field.default}`);
}

const jsdoc = (text, indent = '') =>
  text ? `${indent}/** ${text.replace(/\*\//g, '* /')} */\n` : '';

function tsType(field) {
  let base;
  if (SCALARS[field.type]) base = SCALARS[field.type];
  else if (enumByName.has(field.type) || messageByName.has(field.type)) base = field.type;
  else throw new Error(`unknown type ${field.type}`);
  return field.label === 'repeated' ? `${base}[]` : base;
}

let out = `// GENERATED FILE. Do not edit by hand; run \`npm run generate\`.
// Source: the cTrader Open API proto files in protos/, published by
// Spotware Systems Ltd. under the MIT licence (see protos/LICENSE).

`;

for (const e of enums) {
  out += jsdoc(e.doc);
  out += `export const ${e.name} = {\n`;
  for (const v of e.members) {
    out += jsdoc(v.doc, '  ');
    out += `  ${v.name}: ${v.value},\n`;
  }
  out += `} as const;\n`;
  out += `export type ${e.name} = (typeof ${e.name})[keyof typeof ${e.name}];\n\n`;
}

const withPayload = [];
for (const m of messages) {
  const payloadType = payloadTypeOf(m);
  if (payloadType !== undefined) withPayload.push([m.name, payloadType]);
  const fields = m.members.filter(f => f.name !== 'payloadType');
  out += jsdoc(m.doc);
  if (fields.length === 0) {
    out += `export type ${m.name} = Record<string, never>;\n\n`;
    continue;
  }
  out += `export interface ${m.name} {\n`;
  for (const f of fields) {
    out += jsdoc(f.doc, '  ');
    out += `  ${f.name}${f.label === 'required' ? '' : '?'}: ${tsType(f)};\n`;
  }
  out += `}\n\n`;
}

out += `/** Payload type number of every message that can be sent or received. */\n`;
out += `export const PAYLOAD_TYPE = {\n`;
for (const [name, value] of withPayload) out += `  ${name}: ${value},\n`;
out += `} as const;\n\n`;

out += `/** Message name for a payload type number. */\n`;
out += `export const MESSAGE_NAME: Readonly<Record<number, MessageName>> = {\n`;
for (const [name, value] of withPayload) out += `  ${value}: '${name}',\n`;
out += `};\n\n`;

out += `/** Every message that has a payload type, by name. */\n`;
out += `export interface MessageMap {\n`;
for (const [name] of withPayload) out += `  ${name}: ${name};\n`;
out += `}\nexport type MessageName = keyof MessageMap;\n\n`;

// Requests that are answered by an execution event instead of a "...Res".
const EXECUTION_REQUESTS = [
  'ProtoOANewOrderReq',
  'ProtoOACancelOrderReq',
  'ProtoOAAmendOrderReq',
  'ProtoOAAmendPositionSLTPReq',
  'ProtoOAClosePositionReq',
];
const payloadNames = new Set(withPayload.map(([n]) => n));
const unpaired = [];
out += `/** The message the server answers each request with. */\n`;
out += `export interface ResponseMap {\n`;
for (const [name] of withPayload) {
  if (!name.endsWith('Req')) continue;
  const res = name.replace(/Req$/, 'Res');
  if (payloadNames.has(res)) out += `  ${name}: ${res};\n`;
  else if (EXECUTION_REQUESTS.includes(name)) out += `  ${name}: ProtoOAExecutionEvent;\n`;
  else unpaired.push(name);
}
out += `}\nexport type RequestName = keyof ResponseMap;\n\n`;

// Field metadata used to normalise incoming JSON: enum fields may arrive as
// names and 64-bit integers as strings. Only those fields and nested
// messages are listed. Format: [kind, typeName], kind e=enum m=message l=long.
out += `/** Enum objects by name, for normalising JSON payloads. */\n`;
out += `export const ENUMS: Readonly<Record<string, Readonly<Record<string, number>>>> = {\n`;
for (const e of enums) out += `  ${e.name},\n`;
out += `};\n\n`;

out += `/** Fields that need normalising when read from JSON. */\n`;
out += `export const FIELD_META: Readonly<Record<string, Readonly<Record<string, readonly [kind: 'e' | 'm' | 'l', type?: string]>>>> = {\n`;
for (const m of messages) {
  const entries = [];
  for (const f of m.members) {
    if (f.name === 'payloadType') continue;
    if (enumByName.has(f.type)) entries.push(`${f.name}: ['e', '${f.type}']`);
    else if (messageByName.has(f.type)) entries.push(`${f.name}: ['m', '${f.type}']`);
    else if (LONGS.has(f.type)) entries.push(`${f.name}: ['l']`);
  }
  if (entries.length) out += `  ${m.name}: { ${entries.join(', ')} },\n`;
}
out += `};\n`;

writeFileSync(outFile, out);
const fieldCount = messages.reduce((n, m) => n + m.members.length, 0);
console.log(
  `generated ${enums.length} enums, ${messages.length} messages (${fieldCount} fields), ` +
    `${withPayload.length} payload types`,
);
if (unpaired.length) console.log(`requests without a typed response: ${unpaired.join(', ')}`);
