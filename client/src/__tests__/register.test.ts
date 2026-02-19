import { describe, it, expect, beforeEach } from 'vitest'
import {UserService, ResponseType} from "../service/UserService"

describe('Login', () => {

  var instance:UserService

  beforeEach(() => {
    instance = UserService.getUserServiceInstance()
  });

  it('defines expected routes', async () => {
    const resp : Promise<ResponseType> = instance.Login("","")
    
    expect(resp).rejects.toThrowError()
  })
})