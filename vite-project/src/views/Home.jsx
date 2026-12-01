import MediaRow from '../components/MediaRow.jsx';
import TempCounter from '../components/TempCounter.jsx';
import {useMedia} from '../hooks/apiHooks.js';

const Home = () => {
  const {mediaArray, deleteMedia, modifyMedia} = useMedia();

  return (
    <>
    <TempCounter />

      <h2>My Media</h2>
       <table className="w-full border-collapse">
         <thead>
           <tr>
             <th className="border border-[#ccc] p-4 text-center">Thumbnail</th>
             <th className="border border-[#ccc] p-4 text-center">Title</th>
             <th className="border border-[#ccc] p-4 text-center">Description</th>
             <th className="border border-[#ccc] p-4 text-center">Owner</th>
             <th className="border border-[#ccc] p-4 text-center">Created</th>
             <th className="border border-[#ccc] p-4 text-center">Size</th>
             <th className="border border-[#ccc] p-4 text-center">Type</th>
             <th className="border border-[#ccc] p-4 text-center">Actions</th>
           </tr>
         </thead>
         <tbody>
           {mediaArray.map((item) => (
             <MediaRow
               key={item.media_id}
               item={item}
               deleteMedia={deleteMedia}
               modifyMedia={modifyMedia}
             />
           ))}
         </tbody>
       </table>
    </>
  );
};

export default Home;
