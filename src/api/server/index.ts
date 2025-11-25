import { authService } from "./auth";
import { currencyService } from "./currency";
import { dealService } from "./deals";
import { deviceService } from "./devices";
import { disputeService } from "./disputes";
import { financeService } from "./finance";
import { profileService } from "./profiles";
import { referralsService } from "./referrals";
import { reportService } from "./reports";
import { requisiteService } from "./requisites";

export const api = {
  auth: authService,
  currency: currencyService,
  deals: dealService,
  devices: deviceService,
  disputes: disputeService,
  finance: financeService,
  profiles: profileService,
  referrals: referralsService,
  reports: reportService,
  requisites: requisiteService,
};
