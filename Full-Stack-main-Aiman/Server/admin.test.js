
import { describe, it, expect } from "vitest";
import request from "supertest";
import "dotenv/config";

const app = request(
  `http://localhost:${process.env.PORT || 5000}`
);

const email = process.env.TEST_ADMIN_EMAIL;
const password = process.env.TEST_ADMIN_PASSWORD;

describe("EventHub Automated Test Cases", () => {

  // Test Case 1: Successful Admin Login
  it("TC01 - Successful Admin Login", async () => {
    const res = await app.post("/login").send({
      email: email,
      password: password
    });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("admin Login success");
    expect(res.body.currentUser.role).toBe("admin");
    expect(res.body.currentUser.name).toBe("Aiman AL-Bulushi");
  }, 15000);

  // Test Case 2: Incorrect Admin Password
  it("TC02 - Incorrect Admin Password", async () => {
    const res = await app.post("/login").send({
      email: email,
      password: "WrongPassword123"
    });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("admin login Failed!.");
    expect(res.body.currentUser).toBeUndefined();
  }, 15000);

  // Test Case 3: Invalid User Login
  it("TC03 - Invalid User Login", async () => {
    const res = await app.post("/login").send({
      email: "nonexistent-test-user@example.invalid",
      password: "Test123"
    });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Invaild User!.");
  }, 15000);

  // Test Case 4: Unauthorized Profile Update
  it("TC04 - Reject Invalid Profile Update", async () => {
    const login = await app.post("/login").send({
      email: email,
      password: password
    });

    expect(login.body.message).toBe("admin Login success");

    const res = await app.put("/updateprofile").send({
      _id: login.body.currentUser._id,
      role: "admin",
      fullname: "Test Admin",
      password: "WrongPassword123"
    });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Invalid admin password!");
  }, 15000);

});
