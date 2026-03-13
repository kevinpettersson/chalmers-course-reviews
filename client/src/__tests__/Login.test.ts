import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import {UserService, ResponseType} from "../service/UserService"
import Login from '../components/Login.vue'

/*
beforeEach(() => {
  const mockUser = {
    email:    "test123@gmail.se",
    password: "test123",
    name:     "test"
  }
  instance = UserService.getUserServiceInstance()
});
*/

beforeEach(() => {
  vi.clearAllMocks()
})

// Mock UserService
vi.mock('../service/UserService', () => ({
  ResponseType: {
    SUCC: 'SUCC',
    SERVER_ERROR: 'SERVER_ERROR',
    BAD_CREDENTIALS: 'BAD_CREDENTIALS',
    INVALID_INPUT: 'INVALID_INPUT'
  },
  UserService: {
    getUserServiceInstance: vi.fn().mockReturnValue({
      Login: vi.fn()
    })
  }
}))


const mockedLogin = vi.mocked(UserService.getUserServiceInstance().Login as any)

describe("Login tests", () => {

    it("Login show successfull", async () => {
        mockedLogin.mockResolvedValue(ResponseType.SUCC)
        // mount Login fake RouterLink to avoid warning
        const wrapper = mount(Login, {
            global: {
                stubs: {RouterLink: true}
            }
        })
        //input from user
        await wrapper.find('input[type="email"]').setValue('test@gmail.se')
        await wrapper.find('input[type="password"]').setValue('123')
        // click and flush
        await wrapper.find('button.btn-primary').trigger('click')
        await flushPromises()
        // expected outcome
        expect(mockedLogin).toHaveBeenCalledWith('test@gmail.se', '123')
        expect(wrapper.text()).toContain('You are now logged in')
    })

    it("Login with wrong username or password", async () => {
        mockedLogin.mockResolvedValue(ResponseType.BAD_CREDENTIALS)
        // mount Login fake RouterLink to avoid warning
        const wrapper = mount(Login, {
            global: {
                stubs: {RouterLink: true}
            }
        })
        //input from user
        await wrapper.find('input[type="email"]').setValue('test@gmail.se')
        await wrapper.find('input[type="password"]').setValue('123')
        // click and flush
        await wrapper.find('button.btn-primary').trigger('click')
        await flushPromises()
        // expected outcome
        expect(mockedLogin).toHaveBeenCalled()
        expect(wrapper.text()).toContain('Wrong username or password')
    })


    it("Login with empty input", async () => {
        const wrapper = mount(Login)

        wrapper.find('button.btn-primary').trigger('click')
        await flushPromises()
        expect(mockedLogin).not.toHaveBeenCalled()
        expect(wrapper.text()).toContain('Fields cannot be empty')
    })



})


/*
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

})
  */