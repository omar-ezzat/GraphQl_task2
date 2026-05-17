export async function checkAuth(req) {
  try {
    let cookies = cookie.parse(req.headers.cookie || "");
    let token = cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return null;
    }

    var decoded = await promisify(jwt.verify)(token, process.env.SECRET);

    return decoded;

  } catch (err) {
    return null;
  }
}