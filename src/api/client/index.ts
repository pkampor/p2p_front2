import { authService } from "./auth";
import { deviceService } from "./devices";
import { profileService } from "./profiles";
import { reportService } from "./reports";
import { requisiteService } from "./requisites";


export const apiClient = {
  auth: authService,
  profiles: profileService,
  requisites: requisiteService,
  devices: deviceService,
  reports: reportService,
};
