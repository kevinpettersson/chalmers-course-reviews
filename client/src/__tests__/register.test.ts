import { describe, it, expect, beforeEach, vi } from 'vitest'
import {UserService, ResponseType} from "../service/UserService"
import axios from 'axios';

vi.mock("axios");

var instance: UserService

beforeEach(() => {
    instance = UserService.getUserServiceInstance()
});

describe("Login", () => {
  it("returns SERVER_ERROR when the backend fails", async () => {
    // mock axios to reject with server error
    (axios.post as any).mockRejectedValue({
      response: {
        data: { message: "SERVER_ERROR" }
      }
    });

    const resp = await instance.Login("", "");
    expect(resp).toBe(ResponseType.SERVER_ERROR);
  });
});