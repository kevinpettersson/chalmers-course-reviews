import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CourseCard from '../components/CourseCard.vue'

describe('CourseCard', () => {
    const mockCourse = {
        courseCode: 'CS101',
        courseName: 'Algorithms',
        program: 'DV',
        passRate: 1.5,
        averageGrade: 4.2
    }

    it('rendering props', ()=> {
        const wrapper = mount(CourseCard, { 
            props: { course: mockCourse}
        })

        expect(wrapper.find('h2').text()).toContain('Algorithms')
        expect(wrapper.text()).toContain('Course code: CS101')
        expect(wrapper.text()).toContain('Average grade: 4.2')
    })
})