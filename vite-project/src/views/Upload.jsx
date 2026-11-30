import {useState} from 'react';
import {useNavigate} from 'react-router';
import useForm from '../hooks/formHooks.js';
import {useFile, useMedia} from '../hooks/apiHooks.js';

const Upload = () => {
     const [file, setFile] = useState(null);
     const navigate = useNavigate();
     const {postFile} = useFile();
     const {postMedia} = useMedia();
     const {handleSubmit, handleInputChange, inputs} = useForm(
          doUpload,
          {title: '', description: ''},
     );

     const handleFileChange = (event) => {
         if (event.target.files) {
             setFile(event.target.files[0]);
         }
     };

     async function doUpload() {
         try {
             const token = localStorage.getItem('token');
             const fileData = await postFile(file, token);
             await postMedia(fileData, inputs, token);
             navigate('/');
         } catch (e) {
             console.log(e.message);
         }
     }

     return (
         <>
             <h1>Upload</h1>
             <form className="flex flex-col items-center justify-center" onSubmit={handleSubmit}>
                 <div className="flex w-[80%] flex-col">
                     <label htmlFor="title">Title</label>
                     <input
                         name="title"
                         type="text"
                         id="title"
                         onChange={handleInputChange}
                         className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
                     />
                 </div>
                 <div className="flex w-[80%] flex-col">
                     <label htmlFor="description">Description</label>
                     <textarea
                         name="description"
                         rows={5}
                         id="description"
                         onChange={handleInputChange}
                         className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
                     ></textarea>
                 </div>
                 <div className="flex w-[80%] flex-col">
                     <label htmlFor="file">File</label>
                     <input
                         name="file"
                         type="file"
                         id="file"
                         accept="image/*, video/*"
                         onChange={handleFileChange}
                         className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
                     />
                 </div>
                 <img
                     className="my-[10px] h-[200px] w-[200px] max-w-full rounded-[5px] object-cover"
                     src={
                         file
                         ? URL.createObjectURL(file)
                         : 'https://placehold.co/200?text=Choose+image'
                     }
                     alt="preview"
                 />
                 <button
                     className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white"
                     type="submit"
                     disabled={file && inputs.title.length > 3 ? false : true}
                 >
                     Upload
                 </button>
             </form>
         </>
     );
 };

export default Upload
