import Modal from '../design/Modal'
import Clock from '../design/Clock'
import Time from '../design/Time'

const Main = () => {
  return (
    <div className='flex flex-1 justify-start lg:w-[60%] md:w-full sm:w-full mx-auto'>
        <Modal />
        <div className='flex flex-1 justify-end'>
            <Time />
            <Clock />
        </div>
    </div>
  )
}

export default Main