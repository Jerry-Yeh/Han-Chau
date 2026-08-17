import { Fragment, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';

import { useAppSelector, useAppDispatch } from '~/store/hook';
import { resetUser, setUser } from '~/store/features/user';
import AuthService from '~/services/auth';

import HCLoading from '~/components/Loading';

const App = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isShowLoading = useAppSelector((state) => state.loading.isShow);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(AuthService.auth, async (firebaseUser) => {
      if (!firebaseUser) {
        dispatch(resetUser());
        return;
      }

      const user = await AuthService.queryUser(firebaseUser.uid);
      if (user) {
        dispatch(setUser(user));
      } else {
        navigate('/onboarding');
      }
    });
    return unsubscribe;
  }, [dispatch, navigate]);

  return (
    <Fragment>
      <Outlet />
      <HCLoading isShow={isShowLoading} />
    </Fragment>
  );
};

export default App;
