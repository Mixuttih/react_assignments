import {useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks.js';
import {useUserContext} from '../hooks/contextHooks.js';

const getLikeRecord = (response) => {
  if (!response || response === false) {
    return null;
  }
  if (Array.isArray(response)) {
    return response[0] ?? null;
  }
  if (response.like !== undefined) {
    return response.like;
  }
  if (response.liked === false) {
    return null;
  }
  return response;
};

const getLikeId = (like) => like?.like_id ?? like?.id;

const getLikeCount = (response) => {
  const rawCount = typeof response === 'number'
    ? response
    : response?.count ?? response?.like_count ?? response?.likeCount;
  const count = Number(rawCount);
  if (!Number.isFinite(count) || count < 0) {
    throw new Error('Unexpected like count response');
  }
  return count;
};

const Likes = ({mediaId}) => {
  const {user} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} = useLike();
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [loadedFor, setLoadedFor] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const currentKey = `${mediaId}:${user?.user_id ?? 'anonymous'}`;
  const isLoadingLikes = loadedFor !== currentKey;
  const currentUserLike = isLoadingLikes ? null : userLike;

  useEffect(() => {
    let isCurrent = true;

    const loadLikes = async () => {
      let nextUserLike = null;
      try {
        const countResponse = await getLikeCountByMediaId(mediaId);
        if (isCurrent) {
          setLikeCount(getLikeCount(countResponse));
        }
      } catch (error) {
        console.error('Failed to load media like count:', error);
      }

      if (user) {
        try {
          const userLikeResponse = await getLikeByUser(
            mediaId,
            localStorage.getItem('token'),
          );
          nextUserLike = getLikeRecord(userLikeResponse);
        } catch (error) {
          console.error('Failed to load user media like:', error);
        }
      }

      if (isCurrent) {
        setUserLike(nextUserLike);
        setLoadedFor(currentKey);
      }
    };

    loadLikes();
    return () => {
      isCurrent = false;
    };
  }, [currentKey, getLikeByUser, getLikeCountByMediaId, mediaId, user]);

  const handleLike = async () => {
    if (!user || isUpdating) {
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Cannot update media like without an authentication token.');
      return;
    }

    setIsUpdating(true);
    try {
      if (currentUserLike) {
        const likeId = getLikeId(currentUserLike);
        if (likeId === undefined || likeId === null) {
          throw new Error('Like response is missing its ID');
        }
        await deleteLike(likeId, token);
        setUserLike(null);
        setLikeCount((count) => Math.max(0, count - 1));
      } else {
        const createdLike = await postLike(mediaId, token);
        let nextUserLike = getLikeRecord(createdLike);
        if (!getLikeId(nextUserLike)) {
          nextUserLike = getLikeRecord(await getLikeByUser(mediaId, token));
        }
        if (!nextUserLike || !getLikeId(nextUserLike)) {
          throw new Error('Could not retrieve the created like');
        }
        setUserLike(nextUserLike);
        setLikeCount((count) => count + 1);
      }

      const countResponse = await getLikeCountByMediaId(mediaId);
      setLikeCount(getLikeCount(countResponse));
    } catch (error) {
      console.error('Failed to update media like:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div>
      <button
        className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={handleLike}
        disabled={!user || isLoadingLikes || isUpdating}
      >
        {currentUserLike ? 'Liked' : 'Like'}
      </button>
      <span>{likeCount} likes</span>
    </div>
  );
};

export default Likes;
