import type { Route } from './+types/details';
import type { Project, StrapiProject, StrapiResponse } from '~/types';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router';

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params;

  if (!id) {
    console.error('No ID provided in params');
    throw new Response('Project ID is missing', { status: 400 });
  }

  const apiUrl = `${import.meta.env.VITE_API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`;
  console.log('Fetching project from URL:', apiUrl);

  let res: Response;
  try {
    res = await fetch(apiUrl);
  } catch (err) {
    console.error('Network or fetch error:', err);
    throw new Response('Failed to fetch projects or posts', { status: 500 });
  }

  console.log('Fetch status:', res.status, 'OK?', res.ok);

  if (!res.ok) {
    console.error('Fetch failed with status', res.status);
    throw new Response('Failed to fetch projects or posts', { status: res.status });
  }

  let json: StrapiResponse<StrapiProject>;
  try {
    json = await res.json();
  } catch (err) {
    console.error('Failed to parse JSON:', err);
    throw new Response('Invalid JSON response', { status: 500 });
  }

  if (!json.data || json.data.length === 0) {
    console.warn('No project found for ID:', id);
    throw new Response('Project not found', { status: 404 });
  }

  const item = json.data[0];

  // Map Strapi API fields (capitalized) to lowercase keys
const project: Project = {
  id: item.id,
  documentId: item.documentId,
  title: item.Title || 'No title',
  description: item.Description || 'No description',
  image: item.image?.url 
            ? `${item.image.url}`
            : '/images/no-image.png',
  url: item.url || '#',
  date: item.date || new Date().toISOString(),
  category: item.category || 'Uncategorized',
  featured: item.featured || false,
};


  return { project };
}


const ProjectDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const { project } = loaderData;
  return (
    <>
      <Link
        to='/projects'
        className='flex items-center text-blue-400 hover:text-blue-500 mb-6 transition'
      >
        <FaArrowLeft className='mr-2' /> Back To Projects
      </Link>

      <div className='grid gap-8 md:grid-cols-2 items-start'>
        <div>
          <img
            src={project.image}
            alt={project.title}
            className='w-full rounded-lg shadow-md'
          />
        </div>

        <div>
          <h1 className='text-3xl font-bold text-blue-400 mb-4'>
            {project.title}
          </h1>
          <p className='text-gray-300 text-sm mb-4'>
            {new Date(project.date).toLocaleDateString()} • {project.category}
          </p>
          <p className='text-gray-200 mb-6'>{project.description}</p>

          <a
            href={project.url}
            target='_blank'
            className='inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition'
          >
            View Live Site →
          </a>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailsPage;