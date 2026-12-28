/**
 * fetch לעמודי הניהול. אם ההתחברות פגה (401) - מעביר למסך הכניסה,
 * במקום להציג עמוד שבור או שינוי שלא נשמר.
 */
export async function adminFetch(url, options) {
  const res = await fetch(url, options);
  if (res.status === 401) {
    window.location.assign("/admin/login");
    return new Promise(() => {}); // העמוד מתחלף, אין מה להמשיך
  }
  return res;
}
