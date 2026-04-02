const Home = ({handleNavigate,handleLoading}) => {
    return (
         <div className='w-full bg-white flex items-center justify-center gap-4 h-screen'>
         Test

          <button onClick={handleLoading} className='bg-blue-500 text-white px-4 py-2 rounded'>Show Loading Works</button>

          <button onClick={handleNavigate} className='bg-blue-500 text-white px-4 py-2 rounded'>
            table show
          </button>
      </div>
    )
}

export default Home;