import type { SiteId } from "../sites";
import type { Business } from "./types";
import { clinic } from "./biz/clinic";
import { florist } from "./biz/florist";
import { hotel } from "./biz/hotel";
import { industrial } from "./biz/industrial";
import { property } from "./biz/property";
import { restaurant } from "./biz/restaurant";
import { services } from "./biz/services";

export const BUSINESSES: Record<SiteId, Business> = { industrial, clinic, services, hotel, property, florist, restaurant };
