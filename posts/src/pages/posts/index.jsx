// PostsPage.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Posts } from "../../components/Posts";
import { Container } from "../../components/ui/container";
import { Typo } from "../../components/ui/Typo";
import { Pagination } from "../../components/ui/pagination";
import { 
  getPosts, 
  setPage,
  selectAllPosts, 
  selectPostsLoading, 
  selectPostsLoaded, 
  selectPostsError,
  selectPagination
} from "../../redux/slices/postsSlice";

export const PostsPage = () => {
  const dispatch = useDispatch();

  const allPosts = useSelector(selectAllPosts);
  const loading = useSelector(selectPostsLoading);
  const loaded = useSelector(selectPostsLoaded);
  const error = useSelector(selectPostsError);
  const pagination = useSelector(selectPagination);

  const { currentPage, totalPages, totalCount, limit } = pagination;

  React.useEffect(() => {
    dispatch(getPosts({ page: currentPage, limit }));
  }, [dispatch, currentPage, limit]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      dispatch(setPage(newPage));
    }
  };

  if (loading && !loaded) {
    return (
      <Container>
        <div>Загрузка...</div>
      </Container>
    );
  }

  if (error && !loaded) {
    return (
      <Container>
        <div>Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container>
      <Typo>Публикации</Typo>
      
      <Posts posts={allPosts} />
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        limit={limit}
        onPageChange={handlePageChange}
      />
    </Container>
  );
};