import { z } from "zod";

const addNativeVersionSchema = z.object({
  version: z.string().trim().min(1, { message: "Yêu cầu version" }),
  password: z.string().min(1, { message: "Yêu cầu mật khẩu" }),
  description: z.string(),
});

export default addNativeVersionSchema;
