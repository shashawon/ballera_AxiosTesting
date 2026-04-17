const token = localStorage.getItem("token");
if (token) {
  window.location.href = "/ballera_AxiosTesting/views/home.php";
}

const form = document.getElementById("form");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const uname = document.getElementById("uname").value;
  const pass = document.getElementById("pass").value;

  try {
    const res = await axios.post("http://localhost:3001/auth", {
      username: uname,
      password: pass,
    });

    console.log(res.data);

    if (res.data.token) {
      localStorage.setItem("token", res.data.token);

      if (msg) msg.innerText = "Login success!";

      window.location.href = "/ballera_AxiosTesting/views/home.php";
    }
  } catch (err) {
    console.log(err);
    if (msg) msg.innerText = "Login failed.";
  }
});
