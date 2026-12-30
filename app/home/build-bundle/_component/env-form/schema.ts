import z from "zod";

const ENV_KEY = /^[A-Za-z_][A-Za-z0-9_]*$/;

const envSchema = z.object({
  rows: z
    .array(z.object({ key: z.string().trim(), value: z.string().trim() }))
    .superRefine((rows, ctx) => {
      const addKeyIssue = (index: number, message: string) => {
        ctx.addIssue({ code: "custom", path: [index, "key"], message });
      };

      // Dòng để trống cả hai ô thì bỏ qua
      if (rows.every((row) => !row.key && !row.value)) {
        addKeyIssue(0, "Nhập ít nhất một biến");
        return;
      }

      const keys = new Set<string>();
      rows.forEach(({ key, value }, index) => {
        if (!key) {
          if (value) {
            addKeyIssue(index, "Yêu cầu key");
          }
          return;
        }
        if (!ENV_KEY.test(key)) {
          addKeyIssue(index, "Key chỉ gồm chữ không dấu, số và dấu _");
          return;
        }
        if (keys.has(key)) {
          addKeyIssue(index, "Key bị trùng");
          return;
        }
        keys.add(key);
      });
    }),
});

export default envSchema;
