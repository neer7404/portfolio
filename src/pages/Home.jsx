import profile from '../assets/dp.jpg'
import bg from '../assets/bg.jpg'

const Home = () => {
    return(
    <section style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.4)), url(${bg})` }} className="p-8 text-center bg-cover bg-center">
      <h1 className="text-7xl font-bold text-white">Hi, I'm Nirmal</h1>
      <p className="mt-7 text-lg font-medium  text-white">
        I’m a React Developer passionate about building beautiful websites.
      </p>
      <div className=" flex justify-center mt-15">
        <img src={profile} className='w-100 h-130 rounded-xl' alt="" />
      </div>
      </section>
    )
}

export default Home;