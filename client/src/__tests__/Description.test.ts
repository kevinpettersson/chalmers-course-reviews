import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Description from '@/components/CoursePage/Description.vue'

describe('Description', () => {
    const mockCourse = {
        courseCode: 'CS101',
        courseName: 'Algorithms',
        program: 'DV',
        passRate: 1.5,
        averageGrade: 4.2,
        avgRating: 4.2,
        reviews: []
    }

    it('rendering props', ()=> {
         const wrapper = mount(Description, 
            { props: { course: mockCourse } 
        })
        expect(wrapper.find('.card').exists()).toBeTruthy()
        expect(wrapper.text()).toContain('Algorithms')
        expect(wrapper.text()).toContain('CS101')
        expect(wrapper.text()).toContain('Average grade: 4.2')
    })

})