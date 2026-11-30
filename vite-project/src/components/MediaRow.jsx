import {useNavigate} from 'react-router';

 const MediaRow = (props) => {
   const {item} = props;
   const navigate = useNavigate();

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
      </tr>
   );
 };

 export default MediaRow;
