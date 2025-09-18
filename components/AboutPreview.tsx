import { Link } from "react-router";



const AboutPreview = () => {
    return ( 
    <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-900">
            <img src="/images/profile.jpg" alt="profile" className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"/>
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">About Me</h2>
                <p className="text-gray-200 mb-4 max-w 4xl">
                    Hello John, I have received the template, but in kajabi I did not clarify previously that there is a difference between the course template and the website template. The template you bought is for the website. I have attached a link below that is for a page on kajabi where course templates are sold. I hope you're able to get a refund on that and get the course template or if you want, I can use the template to set up the website pages properly. I will do the website setup for free as an apology.
                </p>
                <Link to='/about' className="inline-block text-blue-400 hover:underline text-sm">Learn More About Me</Link>
            </div>
    </section> );
}
 
export default AboutPreview;