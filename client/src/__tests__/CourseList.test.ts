import CourseList from '../components/CourseList.vue'
import CourseCard from '../components/CourseCard.vue'
import { fetchCourses, getCourse } from '../service/CourseService'
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.clearAllMocks()
})

const mockCourses = [
    {
        courseCode: 'CS101',
        courseName: 'Algorithms',
        program: 'DAT',
        passRate: 7,
        averageGrade: 4.2,
        reviews: [],
        avgRating: 0
    },
    {
        courseCode: 'DIT555',
        courseName: 'Math',
        program: 'DV',
        passRate: 2,
        averageGrade: 4.5,
        reviews: [],
        avgRating: 0
    },
    {
        courseCode: 'DIT123',
        courseName: 'Com',
        program: 'IT',
        passRate: 1.5,
        averageGrade: 6,
        reviews: [],
        avgRating: 0
    }
]

// Mock the CourseService module
vi.mock('../service/CourseService', ()=> ({
        fetchCourses: vi.fn(),
}))

// Mock the functions
const mockedFetchedCourses = vi.mocked(fetchCourses)

// Specify the return value for the functions
mockedFetchedCourses.mockResolvedValue(mockCourses)

describe('CourseList', () => {
    
    it('calls fetchCourses on mount', async ()=> {
        mount(CourseList)

        expect(mockedFetchedCourses).toHaveBeenCalled()
    })

    it('renders one CourseCard per course', async ()=> {
        const wrapper = mount(CourseList)

        // wait for all promises to resolve
        await flushPromises() 

        // check that all components have been fethced
        const cards = wrapper.findAllComponents({ name: 'CourseCard' })
        expect(cards.length).toBe(mockCourses.length)
    })

    it('navigates when a course is clicked', async ()=> {
        // Create a mock function
        const mockPush = vi.fn()

        // mount the component with the router that calls the mock function
        const wrapper = mount(CourseList, {
            global: {
                mocks: {
                    $router: {
                        push: mockPush
                    }
                }
            }
        })

        // wait for all promises to resolve
        await flushPromises() 

        // get the first CourseCard component and click it
        const card = wrapper.findAllComponents({ name: 'CourseCard' })[0]
        await card?.trigger('click')

        // check that the mockPush function was called
        expect(mockPush).toHaveBeenCalledWith({
            name: 'CourseView',
            params: { courseCode: mockCourses[0]?.courseCode }
        })
    })
})