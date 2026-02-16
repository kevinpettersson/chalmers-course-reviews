import { describe, it, expect, beforeEach } from 'vitest'
import {UserService} from "../service/UserService"

describe('Login', () => {

  var instance:UserService

  beforeEach(() => {
    instance = UserService.getUserServiceInstance()
  });

  it('defines expected routes', () => {
    const resp = instance.Login("","")
    
    expect(resp).toThrowError()
    

   
  })
})