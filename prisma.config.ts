import { defineConfig } from "@prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Replace the process.env line with your actual connection string 
    // just for this one push to make it "possible"
    url: "postgresql://neondb_owner:npg_o73mHNyABSbd@ep-rapid-butterfly-aiw5o1mo-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require", 
  },
});

