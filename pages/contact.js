import styles from '../styles/About.module.css'
import Image from 'next/image'


export default function Contact() {
    return (
        <div className='contact'>
            <div className='contacttitle'>
                <h1>Contact Me</h1>
            </div>
            <br></br>
            <div className='contactlogos'>
                <div className='github'>
                    <a href='https://github.com/prijacash'>
                        <img src='/github.png' alt='github icon' width={70}/>
                    </a>
                </div>

                <div className='x'>
                    <a href='https://x.com/prijacash'>
                        <img src='/x.png' alt='X profile' width={70}/>
                    </a>
                </div>
                
                <div className='linkedin'>
                    <a href='https://www.linkedin.com/in/prijacash/'>
                        <img src='/linkedin.png' alt='linkedin icon' width={70}/>
                    </a>
                </div>

                
            </div>
        </div>
    )
}
