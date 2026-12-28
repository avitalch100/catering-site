import { NextResponse } from "next/server";

// מגן על כל /admin/* מלבד עמוד ההתחברות עצמו,
// ועל כל /api/admin/* מלבד הכניסה והיציאה.
// הבדיקה: יש עוגיית אימות תקינה שתואמת לסיסמה שהוגדרה במשתנה הסביבה ADMIN_PASSWORD.
const PUBLIC_PATHS = ["/admin/login", "/api/admin/login", "/api/admin/logout"];

export function middleware(req) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();

  const cookie = req.cookies.get("cc_admin_auth")?.value;
  const expected = process.env.ADMIN_PASSWORD ? process.env.ADMIN_PASSWORD.trim() : "";
  if (!cookie || !expected || cookie !== expected) {
    // בקשות נתונים מקבלות שגיאה 401; רק עמודים מופנים למסך הכניסה.
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "נדרשת התחברות" }, { status: 401 });
    }
    const loginUrl = new URL("/admin/login", req.url);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
