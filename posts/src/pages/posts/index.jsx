import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Posts } from "../../components/Posts";
import { Container } from "../../components/ui/container";
import { Typo } from "../../components/ui/Typo";
import { Pagination } from "../../components/ui/Pagination";
import { PostsFilter } from "../../components/ui/PostsFilter";
import {
  getPosts,
  setPage,
  selectPostsLoading,
  selectPostsLoaded,
  selectPostsError,
  selectPagination,
  selectFilteredAndSortedPosts,
  selectFilteredPostsCount
} from "../../redux/slices/postsSlice";
import { selectSearchQuery } from "../../redux/slices/filterSlice";

export const PostsPage = () => {
  const dispatch = useDispatch();

  const filteredPosts = useSelector(selectFilteredAndSortedPosts);
  const filteredPostsCount = useSelector(selectFilteredPostsCount);
  const searchQuery = useSelector(selectSearchQuery);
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

  const showFilteredCount = searchQuery.trim() !== '';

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

      <PostsFilter />

      {showFilteredCount && (
        <div style={{ marginBottom: '16px', color: '#666', fontSize: '14px' }}>
          Постов на странице: {filteredPostsCount}
        </div>
      )}

      <Posts posts={filteredPosts} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={showFilteredCount ? filteredPostsCount : totalCount}
        limit={limit}
        onPageChange={handlePageChange}
      />
    </Container>
  );
};