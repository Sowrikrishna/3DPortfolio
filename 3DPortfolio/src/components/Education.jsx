import React from 'react'
import {motion} from 'framer-motion';
import {styles} from '../style';
import {SectionWrapper} from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';
import {educations} from '../constants';
import Tilt from 'react-tilt';


const EducationCard = ({index, description, designation, name, year, company}) => {
  return (
    <Tilt options={{max:45,scale: 1,speed: 450}}>
      <motion.div variants={fadeIn("up", "spring", index *0.5, 0.75)} className='bg-black-200 p-5 rounded-3xl xs:w-[320px] w-full'>
        <p className='text-white font-bold text-[24px] blue-text-gradient'>{company}</p>
        <p className='text-white font-bold text-[18px] pink-text-gradient'>{designation}</p>
        <p className='text-white font-bold text-[18px] green-text-gradient'>{year}</p>
        <p className='mt-2'>{description}</p>
        
      </motion.div>
    </Tilt>
  )
};


const Education = () => {
  return (
    <>
      <div className='bg-black-100 rounded-[20px]'>
        <div className={`${styles.padding} bg-tertiary rounded-2xl min-h-[300px]`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What i studied</p>
          <h2 className={styles.sectionHeadText}>Education</h2>
        </motion.div>
        </div>

        <div className={`${styles.paddingX} -mt-20 pb-14 flex flex-wrap gap-7`}>
          {educations.map((education, index)=>(
            <EducationCard key={education.name} index={index} {...education}/>
          ))}

        </div>
      </div>
    </>
  )
}

export default SectionWrapper(Education,"Feedback");