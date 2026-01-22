import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <section className='about-grid'>
      <div>
        <img src={assets.aboutImage} alt="about-image" className='about-image' />
      </div>
      <div>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi maxime culpa eos incidunt blanditiis. Odio ut voluptatem tempore laboriosam suscipit eius obcaecati doloribus ab nisi, placeat voluptate provident aliquam quia vitae nam beatae ipsa saepe voluptas assumenda inventore, id laborum. Dolorum cum, neque optio mollitia corrupti officiis sint assumenda ab, odio dolore saepe amet tempora vitae omnis voluptatum natus.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis asperiores in ipsam nostrum ducimus deleniti dicta quod aspernatur dolorem sequi?</p>
      </div>
    </section>
  )
}

export default About
