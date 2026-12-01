import Likes from './Likes.jsx';

const SingleView = ({item, setSelectedItem}) => {
  if (!item) {
    return null;
  }

  const isImage = item.media_type.startsWith('image/');
  const isVideo = item.media_type.startsWith('video/');

  return (
    <dialog
      className="fixed top-[5%] z-[9999] h-[70%] bg-black/80 text-white/87"
      open
      aria-labelledby="media-title"
      onCancel={() => setSelectedItem(null)}
    >
      <button
        className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white"
        type="button"
        onClick={() => setSelectedItem(null)}
        aria-label="Close"
      >
        Close
      </button>
      <h2 id="media-title">{item.title}</h2>
      {isImage && <img className="h-1/2 max-w-full object-contain" src={item.filename} alt={item.title} />}
      {isVideo && <video className="h-1/2 max-w-full object-contain" src={item.filename} controls />}
      <p>{item.description}</p>
      <p>Owner: {item.username}</p>
      <p>Created: {new Date(item.created_at).toLocaleString('fi-FI')}</p>
      <p>Type: {item.media_type}</p>
      <Likes mediaId={item.media_id} />
    </dialog>
  );
};

export default SingleView;
