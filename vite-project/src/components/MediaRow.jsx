import {useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks.js';

 const MediaRow = (props) => {
   const {item, deleteMedia} = props;
   const navigate = useNavigate();
   const {user} = useUserContext();
   const isAdmin = user?.role === 'admin' || user?.user_level === 'admin';
   const canManage = Boolean(user) && (isAdmin || user.user_id === item.user_id);

   const handleDelete = async (event) => {
     event.stopPropagation();
     try {
       const token = localStorage.getItem('token');
       await deleteMedia(item.media_id, token);
       navigate(0);
     } catch (error) {
       console.error('Failed to delete media:', error);
     }
   };

   const handleModify = (event) => {
     event.stopPropagation();
     console.log('Modify media:', item);
   };

   return (
      <tr
        key={item.media_id}
        onClick={() => navigate('/single', {state: {item}})}
      >
        <td className="border border-[#ccc] p-4 text-center">
          <img className="h-[200px] w-[260px] max-w-full object-cover" src={item.thumbnail} alt={item.title} />
        </td>
        <td className="border border-[#ccc] p-4 text-center">{item.title}</td>
        <td className="border border-[#ccc] p-4 text-center">{item.description}</td>
        <td className="border border-[#ccc] p-4 text-center">{item.username}</td>
        <td className="border border-[#ccc] p-4 text-center">{new Date(item.created_at).toLocaleString('fi-FI')}</td>
        <td className="border border-[#ccc] p-4 text-center">{item.filesize}</td>
        <td className="border border-[#ccc] p-4 text-center">{item.media_type}</td>
        <td className="border border-[#ccc] p-4 text-center">
          {canManage && (
            <>
              <button
                className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white"
                type="button"
                onClick={handleModify}
              >
                Modify
              </button>
              <button
                className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white"
                type="button"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
        </td>
      </tr>
   );
 };

 export default MediaRow;
