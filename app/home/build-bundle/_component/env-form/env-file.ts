export type EnvRow = { key: string; value: string };

const ENV_LINE = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/;

// Đọc nội dung file .env. Giá trị được giữ nguyên (kể cả dấu nháy) vì backend
// ghi lại đúng dạng KEY=VALUE vào file .env của source
export const parseEnvFile = (content: string) => {
  const env = new Map<string, string>();
  const errorLines: number[] = [];

  content.split(/\r\n|\r|\n/).forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      return;
    }
    const match = ENV_LINE.exec(line);
    if (!match) {
      errorLines.push(index + 1);
      return;
    }
    env.set(match[1], match[2].trim());
  });

  const rows: EnvRow[] = [...env].map(([key, value]) => ({ key, value }));
  return { rows, errorLines };
};

// Key đã có thì cập nhật value, key mới thì thêm xuống dưới, bỏ các dòng trống
export const mergeEnvRows = (currentRows: EnvRow[], fileRows: EnvRow[]) => {
  const fileEnv = new Map(fileRows.map((row) => [row.key, row.value]));
  const rows = currentRows
    .filter((row) => row.key.trim() || row.value.trim())
    .map((row) => ({
      key: row.key,
      value: fileEnv.get(row.key.trim()) ?? row.value,
    }));
  const currentKeys = new Set(rows.map((row) => row.key.trim()));
  return [...rows, ...fileRows.filter((row) => !currentKeys.has(row.key))];
};
