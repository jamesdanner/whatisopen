import { NextRequest, NextResponse } from "next/server";

const stores = [
  "walmart","target","costco","kroger","samsclub","aldi","wholefoods","traderjoes",
  "publix","safeway","meijer","heb","wegmans","cvs","walgreens","dollargeneral",
  "dollartree","fivebelow","homegoods","marshalls","homedepot","lowes","ikea",
  "acehardware","menards","tractorsupply","flooranddecor","harborfreight","basspro",
  "cabelas","chickfila","mcdonalds","starbucks","dunkin","crackerbarrel","olivegarden",
  "texasroadhouse","applebees","chilis","wafflehouse","ihop","panera","subway",
  "tacobell","bw3","dennys","burgerking","pizzahut","bankofamerica","chase",
  "wellsfargo","citibank","usbank","capitalone","pncbank","tdbank","usps","ups",
  "fedex","planetfitness","lafitness","goodwill","barnesandnoble","bestbuy","petsmart","petco"
];

const holidays = [
  "memorial-day","independence-day","labor-day","thanksgiving","christmas",
  "new-years-day","easter","presidents-day"
];

const storeSet = new Set(stores);
const holidaySet = new Set(holidays);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Match /is-{brand}-open-on-{holiday}
  const match = pathname.match(/^\/is-([a-z0-9]+)-open-on-([a-z0-9-]+)$/);
  if (match) {
    const brand = match[1];
    const holiday = match[2];
    if (storeSet.has(brand) && holidaySet.has(holiday)) {
      const url = request.nextUrl.clone();
      url.pathname = `/brand-holiday/${brand}/${holiday}`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

// Match any path starting with /is-
export const config = {
  matcher: ["/((?:is-).*)"],
};
