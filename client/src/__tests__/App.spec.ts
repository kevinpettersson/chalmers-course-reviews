import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'


describe('App', () => {
  it('mounts renders properly', () => {
    const wrapper = mount(App)

    const links = wrapper.findAll('router-link');
    expect(links).toHaveLength(2);

    expect(links[0]?.text()).toBe('Project Group 4');
    expect(links[1]?.text()).toBe('login');
    expect(wrapper.find('button').text()).toContain('Search')
  })
})