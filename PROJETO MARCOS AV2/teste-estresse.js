import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "10s", target: 20 },   // sobe pra 20 usu�rios
    { duration: "20s", target: 50 },   // sobe pra 50
    { duration: "20s", target: 100 },  // sobe pra 100 - aqui quebra
    { duration: "10s", target: 0 },    // desce pra 0
  ],
  thresholds: {
    http_req_failed: ["rate<0.1"],
    http_req_duration: ["p(95)<500"],
  },
};

export default function () {
  const res = http.get("http://localhost:3000/");
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
