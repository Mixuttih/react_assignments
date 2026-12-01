import {useNavigate} from 'react-router';
import {useState} from 'react';
import {useUserContext} from '../hooks/contextHooks.js';

 const MediaRow = (props) => {
   const {item, deleteMedia, modifyMedia} = props;
   const navigate = useNavigate();
   const {user} = useUserContext();
   const [isModifyOpen, setIsModifyOpen] = useState(false);
   const [title, setTitle] = useState(item.title);
   const [description, setDescription] = useState(item.description);
   const [modifyError, setModifyError] = useState('');
   const [isSaving, setIsSaving] = useState(false);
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
     setTitle(item.title);
     setDescription(item.description);
     setModifyError('');
     setIsModifyOpen(true);
   };

   const handleModifySubmit = async (event) => {
     event.preventDefault();
     event.stopPropagation();
     const token = localStorage.getItem('token');
     if (!token) {
       setModifyError('You must be logged in to modify media.');
       return;
     }

     setIsSaving(true);
     setModifyError('');
     try {
       await modifyMedia(item.media_id, {title, description}, token);
       navigate(0);
     } catch (error) {
       console.error('Failed to modify media:', error);
       setModifyError(error instanceof Error ? error.message : 'Failed to modify media.');
       setIsSaving(false);
     }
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
          {isModifyOpen && (
            <div
              className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4"
              onClick={(event) => {
                event.stopPropagation();
                setIsModifyOpen(false);
              }}
            >
              <section
                className="w-full max-w-[500px] rounded-[5px] bg-[#222] p-6 text-white"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`modify-title-${item.media_id}`}
                onClick={(event) => event.stopPropagation()}
              >
                <h2 id={`modify-title-${item.media_id}`}>Modify media</h2>
                <form className="flex flex-col" onSubmit={handleModifySubmit}>
                  <label htmlFor={`modify-name-${item.media_id}`}>Title</label>
                  <input
                    className="my-[10px] rounded-[5px] border border-[#ccc] bg-white p-[10px] text-black"
                    id={`modify-name-${item.media_id}`}
                    name="title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                  <label htmlFor={`modify-description-${item.media_id}`}>Description</label>
                  <textarea
                    className="my-[10px] rounded-[5px] border border-[#ccc] bg-white p-[10px] text-black"
                    id={`modify-description-${item.media_id}`}
                    name="description"
                    rows={4}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                  {modifyError && <p role="alert">{modifyError}</p>}
                  <div className="flex justify-end gap-2">
                    <button
                      className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white"
                      type="button"
                      disabled={isSaving}
                      onClick={() => setIsModifyOpen(false)}
                    >
                      Cancel
                    </button>
                    <button
                      className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white disabled:cursor-not-allowed disabled:opacity-50"
                      type="submit"
                      disabled={isSaving}
                    >
                      {isSaving ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </form>
              </section>
            </div>
          )}
        </td>
      </tr>
   );
 };

 export default MediaRow;
