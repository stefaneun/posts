import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPosts } from '../../../redux/slices/postsSlice';
import { Spinner } from '../../../components/ui/loader';
import { LoaderContainer } from '../../../components/ui/loader';
import { LoaderText } from '../../../components/ui/loader';


export const PostsProvider = ({ children }) => {
    const dispatch = useDispatch();
    const { loaded, loading, error } = useSelector((state) => state.posts);

    useEffect(() => {
        if (!loaded && !loading) {
            dispatch(getPosts());
        }
    }, [dispatch, loaded, loading]);

    if (loading) {
        return (

            <LoaderContainer>
                <Spinner />
                <LoaderText>Загрузка постов...</LoaderText>
            </LoaderContainer>

        );
    }

    if (error) {
        return <div>Ошибка загрузки постов: {error}</div>;
    }

    return children;
}