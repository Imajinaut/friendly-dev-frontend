const About = () => {
  return (
    <>
        <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900"> 
          {/* intro */}
          <div className="flex flex-col md:flex-row md:item-start items-center gap-10 mb-12">
            <img src="/images/profile.jpg" alt="profile" className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"/>
         
          <div>
              <h1 className="text-3xl font-bold text-white mb-2"> Hey, I'm Brad </h1>
              <p className="text-gray-300 text-lg">
                Hello John, I have received the template, but in kajabi I did not clarify previously that there is a difference between the course template and the website template. The template you bought is for the website. I have attached a link below that is for a page on kajabi where course templates are sold. I hope you're able to get a refund on that and get the course template or if you want, I can use the template to set up the website pages properly. I will do the website setup for free as an apology.
              </p>
          </div>
           </div>
          {/* bio section */}
          <div className="mb-12">
             <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
             <p className="text-gray-300 leading-relaxed">Hello John, I have received the template, but in kajabi I did not clarify previously that there is a difference between the course template and the website template. The template you bought is for the website. I have attached a link below that is for a page on kajabi where course templates are sold. I hope you're able to get a refund on that and get the course template or if you want, I can use the template to set up the website pages properly. I will do the website setup for free as an apology.</p>
          </div>

          {/* tech stack */}
          <h2 className="text-2xl font-semibold text-white mb-4">Tech I Use</h2>
          <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
            {[
              'React', 'Next.js', "Vue", "Tailwind CSS", "Node.js", "Laravel" , "Prisma", "Docker"
            ].map((tech)=>(
                  <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">{tech}</li>
            ))}
          </ul>
        </div>
    </>
  )
}

export default About