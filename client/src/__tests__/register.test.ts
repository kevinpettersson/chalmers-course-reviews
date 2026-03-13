import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import Register from '../components/Register.vue'
import {UserService, ResponseType} from "../service/UserService"
import { RouterLink } from 'vue-router'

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
    INVALID_EMAIL: 'INVALID_EMAIL',
    INVALID_PASSWORD: 'INVALID_PASSWORD',
    CREDENTIALS_ARE_TAKEN: 'CREDENTIALS_ARE_TAKEN',
    INVALID_INPUT: 'INVALID_INPUT'
  },
  UserService: {
    getUserServiceInstance: vi.fn().mockReturnValue({
      Register: vi.fn()
    })
  }
}))

const mockedRegister = vi.mocked(UserService.getUserServiceInstance().Register as any)

describe("Register tests", () => {

  it("Register return successfull", async () => {
    mockedRegister.mockResolvedValue(ResponseType.SUCC)
    // mount Register fake RouterLink to avoid warning
    const wrapper = mount(Register, {
      global: {
        stubs: {RouterLink: true}
      }
    })

    //input from user
    await wrapper.find('input[type="text"]').setValue('test')
    await wrapper.find('input[type="email"]').setValue('test@gmail.se')
    await wrapper.find('input[type="password"]').setValue('123')
    // clicks and flush
    await wrapper.find('button.btn-primary').trigger('click')
    await flushPromises()
    // expected that it have been called with the input from user
    expect(mockedRegister).toHaveBeenCalledWith(
      'test@gmail.se', '123', 'test'
    )
    // check that return messages is correct
    expect(wrapper.text()).toContain('Account created successfully')
    expect(wrapper.text()).toContain('Redirecting you to login...')
  })

  it("Register but alredy email is taken", async () => {
    mockedRegister.mockResolvedValue(ResponseType.CREDENTIALS_ARE_TAKEN)
    // mount Register fake RouterLink to avoid warning
    const wrapper = mount(Register, {
      global: {
        stubs: {RouterLink: true}
      }
    })
    // cant be empty, user inputs
    await wrapper.find('input[type="text"]').setValue('test')
    await wrapper.find('input[type="email"]').setValue('test@gmail.se')
    await wrapper.find('input[type="password"]').setValue('123')
    // click and flush
    await wrapper.find('button.btn-primary').trigger('click')
    await flushPromises()
    // expect that the email is taken
    expect(wrapper.text()).toContain(ResponseType.CREDENTIALS_ARE_TAKEN)
  })

  it("register with empty fields", async () => {
  const wrapper = mount(Register)

  await wrapper.find('button.btn-primary').trigger('click')

  expect(wrapper.text()).toContain("Fields cannot be empty")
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