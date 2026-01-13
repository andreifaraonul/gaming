import fs from "node:fs";
import path from "node:path";

export type AppConfig = {
  branding: {
    name: string;
    tagline: string;
  };
  features: {
    registrationEnabled: boolean;
    discordLoginEnabled: boolean;
    email2FAEnabled: boolean;
    privateProfilesEnabled: boolean;
  };
  auth: {
    smtp: {
      host: string;
      port: number;
      from: string;
    };
  };
};

export function getConfig(): AppConfig {
  const filePath = path.join(process.cwd(), "config.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as AppConfig;
}
