import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CourseNotFound from '../components/CoursePage/CourseNotFound.vue'

describe('CourseNotFound', () => {
  it('rendering props', () => {
    const wrapper = mount(CourseNotFound, {
      global: {
        stubs: { 'router-link': { template: '<a><slot /></a>' } }
      }
    })

    expect(wrapper.text()).toContain('404')
    expect(wrapper.text()).toContain('Course Not Found')
  })
})