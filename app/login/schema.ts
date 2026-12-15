import z from "zod";

const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const loginSchema = z.object({
  username: z
    .email({ message: "Yêu cầu nhập đúng định email" })
    .min(1, { message: "Yêu cầu email" }),
  password: z
    .string()
    .min(1, { message: "Yêu cầu password" })
    .refine(
      (value) => {
        return true;
        return PASSWORD.test(value);
      },
      { message: "Mật khẩu chưa đủ mạnh" },
    ),
});

export default loginSchema;
