
import Link from 'next/link'
const About = async () => {

  return (<div className="text-emerald-800 dark:text-emerald-100 flex flex-col h-screen">
    <h2 className="text-2xl text-center mb-20">Keep a can of paint from going into the landfill</h2>
    <div className="flex flex-col justify-middle align-middle md:items-center">

      <Link href="/give-away" className="bg-emerald-300 dark:bg-emerald-800 border-2 hover:bg-emerald-100
      dark:hover:bg-emerald-600
         border-emerald-800 p-4 rounded-md h[25-vh] my-12 mx-4 md:w-72 text-center"
      >Give away paint</Link>
      <Link href="/latest-paints" className="bg-emerald-300 dark:bg-emerald-800 border-2 hover:bg-emerald-100
      dark:hover:bg-emerald-600
         border-emerald-800 p-4 rounded-md h[25-vh] my-12 mx-4 md:w-72 text-center"
      >Find scrap paint</Link>
    </div>
  </div>)

}

export default About;