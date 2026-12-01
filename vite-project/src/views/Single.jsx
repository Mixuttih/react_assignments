import {useLocation, useNavigate} from 'react-router';
import Likes from '../components/Likes.jsx';

const Single = () => {
  const navigate = useNavigate();
  const {state} = useLocation();
  const {item} = state || {};

  if (!item) {
    return (
      <div>
        <p>Media item not found.</p>
        <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" onClick={() => navigate(-1)}>Go back</button>
      </div>
    );
  }

  const isImage = item.media_type.startsWith('image/');
  const isVideo = item.media_type.startsWith('video/');

  return (
    <div>
      <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" onClick={() => navigate(-1)}>Go back</button>
      <h2>{item.title}</h2>
      {isImage && <img className="max-w-full" src={item.filename} alt={item.title} />}
      {isVideo && <video className="h-1/2 max-w-full object-contain" src={item.filename} controls />}
      <p>{item.description}</p>
      <p>Owner: {item.username}</p>
      <p>Created: {new Date(item.created_at).toLocaleString('fi-FI')}</p>
      <p>Type: {item.media_type}</p>
      <Likes mediaId={item.media_id} />
    </div>
  )
}

export default Single
