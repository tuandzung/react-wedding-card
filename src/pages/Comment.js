import React, {useState, useEffect} from 'react'
import db from '../firebase-config'; // Adjust the path as necessary
import { collection, addDoc, getDocs, doc, deleteDoc, Timestamp,query,orderBy } from 'firebase/firestore';

function Comment() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [comItemList, setComItemList] = useState([]);
    const max_name_length = 10;
    const max_password_length = 10;
    const max_text_length = 300;
    
    // State management for modal and deletion
    const [showModal, setShowModal] = useState(null);
    const [deletePassword, setDeletePassword] = useState('');
    const [commentToDelete, setCommentToDelete] = useState(null);

    const [visibleComments, setVisibleComments] = useState(5);
    const [isExpanded, setIsExpanded] = useState(false); // Track whether comment list is expanded

     // Handle 'Show More' or 'Close' button click for comments
     const toggleCommentsVisibility = () => {
        if (isExpanded) {
            // If currently expanded, return to initial state (5 comments)
            setVisibleComments(5);
            setIsExpanded(false);
        } else {
            // If currently collapsed, show all comments
            setVisibleComments(comItemList.length);
            setIsExpanded(true);
        }
    };

    // Delete comment
    const deleteComment = async (id, originalPassword) => {
        if (deletePassword !== originalPassword) {
            alert('Password does not match.');
            return;
        }
        await deleteDoc(doc(db, "comItem", id));
        setComItemList(comItemList.filter(comment => comment.id !== id));
        setShowModal(null); // Hide modal
        setDeletePassword(''); // Reset password input field
        alert('Message has been deleted.');
    };

    // Date format conversion
    const formatDate = (date) => {
        const d = new Date(date);
        const month = `${d.getMonth() + 1}`.padStart(2, '0'); // Month starts from 0, so add 1
        const day = `${d.getDate()}`.padStart(2, '0');
        return `${month} ${day}`;
    };

    // Mount comment data
    useEffect(() => {
        const fetchComments = async () => {
            const querySnapshot = await getDocs(query(collection(db, "comItem"), orderBy("date", "desc")));
            const comments = querySnapshot.docs.map(doc => ({
                id: doc.id,
                 ...doc.data(),
                 date: formatDate(doc.data().date.toDate()) // Change date format
            }));
            setComItemList(comments);
        };
        fetchComments();
    }, []);

    // Register comment
    const onCommentSubmit = async () => {

        if (name === '' || name === '' || message === '') {
            alert("Please fill in all fields.");
            return;
        }

        try {
            const docRef = await addDoc(collection(db, "comItem"), {
                name: name,
                password: password, // Reminder: Consider security implications
                message: message,
                date: Timestamp.fromDate(new Date()), // Use Firestore Timestamp
            });

             // Reset form fields
            setName('');
            setPassword('');
            setMessage('');

            // Update local state with new comment for immediate UI update
            setComItemList([...comItemList, {
                id: docRef.id,
                name: name,
                password: password,
                message: message,
                date: formatDate(new Date()),
            }]);
             // Provide feedback to the user
            alert('Guestbook message has been registered.');
        } catch (error) {
            console.error("Error adding document: ", error);
            alert('Failed to register guestbook message. Please try again.');
        }
    };



  return (
    <div className='bc-pink container'>
        <div className='title'>Guestbook</div>
        <div className='commment_content'>
            <div>
                <input
                    type="text"
                    value={name}
                    placeholder='Name'
                    onChange={(e) => setName(e.target.value)}
                    maxLength={max_name_length}
                />
                <input
                    type="password"
                    value={password}
                    placeholder='Password'
                    onChange={(e) => setPassword(e.target.value)}
                    maxLength={max_password_length}
                />
            </div>
            <textarea
                className='comment__message'
                value={message}
                placeholder='Congratulations Message'
                onChange={(e) => setMessage(e.target.value)}
                maxLength={max_text_length}
            />
            <button className='comment__btn' onClick={onCommentSubmit}>Write Message</button>
        </div>
        {/* <div className='comment__line'></div> */}
        <div className='comment__container-data'>
                {comItemList.slice(0, visibleComments).map((commentItem) => (
                    <div className='comment__data' key={commentItem.id}>
                        <div className='comment__data-p'>
                            <div>{commentItem.name}</div>
                            <div className='comment__data-pp'>
                                <div className='comment__date'>{commentItem.date}</div>
                                <button 
                                className="comment__btn-close"
                                onClick={() => {
                                    setShowModal(showModal === commentItem.id ? null : commentItem.id);
                                    setCommentToDelete({id: commentItem.id, password: commentItem.password});
                                         }}>&times;</button>
                            </div>
                        </div>
                        <div className='comment__data-com'>{commentItem.message}</div>
                        { showModal === commentItem.id && (
                            <div className='comment__password'>
                                <input
                                        type="password"
                                        placeholder='Enter Password'
                                        value={deletePassword}
                                        onChange={(e) => setDeletePassword(e.target.value)}
                                    />
                                <button
                                    onClick={() => deleteComment(commentToDelete.id, commentToDelete.password)}
                                >Delete</button>
                            </div>
                            )}
                    </div> 
                ))}
                {comItemList.length > 5 && (
                    <button onClick={toggleCommentsVisibility} className='comment__btn-more'>
                        {isExpanded ? 'Close' : 'Show More'}
                    </button>
                )}
        </div>
    </div>
  )
}

export default Comment
