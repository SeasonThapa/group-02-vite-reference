import "./style.css";

const target = document.querySelector("#deploy-url");
if (target) {
  target.textContent = __DEPLOY_URL__;
}
