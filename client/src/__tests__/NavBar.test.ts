import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import Navbar from '../components/Navbar.vue'
import { getCourseByName } from '../service/CourseService'
import router from '@/router'

beforeEach(() => {
    vi.clearAllMocks()
})
// mock router
vi.mock('@/router', () => ({
  default: {
    push: vi.fn()
  }
}))
// mock courseservice
vi.mock('../service/CourseService', () => ({
    getCourseByName: vi.fn()
}))
// course
const mockCourses = [
  { courseCode: 'DIT123',
    courseName: 'Com',
    program: 'IT',
    passRate: 1.5,
    averageGrade: 6,
    reviews: [],
    avgRating: 0 }
]
const mockedGetCourse = vi.mocked(getCourseByName)

describe("Navbar tests", () => {

    it("Searching on a course should go to that course", async () => {
        mockedGetCourse.mockResolvedValue(mockCourses)

        // mount navbar fake routerlink to avoid warning
        const wrapper = mount(Navbar, {
            global: {
                stubs: {RouterLink: true},
            }
        })
        // user input and pressing search
        await wrapper.find('input[type="search"]').setValue('Com')
        await wrapper.find('form').trigger('submit')
        await flushPromises()
        // user pressing on the retrieved course
        await wrapper.find('.list-group-item').trigger('click')
        expect(router.push).toHaveBeenCalledWith('/course/DIT123')
    })

      it("Searching on a course that is not in the database", async () => {
        // retrieves nothing, not in the database
        mockedGetCourse.mockResolvedValue([])

        // mount navbar fake routerlink to avoid warning
        const wrapper = mount(Navbar, {
            global: {
                stubs: {RouterLink: true},
            }
        })
        // user input and pressing search
        await wrapper.find('input[type="search"]').setValue('Netflix123')
        await wrapper.find('form').trigger('submit')
        await flushPromises()
        // expect a error message 
        expect(wrapper.text()).toContain('No courses found')
    })
})