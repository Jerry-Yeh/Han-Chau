import { Fragment, useEffect, useRef } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { useTranslation } from 'react-i18next';

import { useAppSelector, useAppDispatch } from '~/store/hook';
import { resetUser, setUser } from '~/store/features/user';
import AuthService from '~/services/auth';

import HCLoading from '~/components/Loading';
import HCSnackBar from '~/components/SnackBar';

import type { HandleSnackBar } from '~/components/SnackBar';

const App = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const snackBarRef = useRef<HandleSnackBar>(null);
  const isShowLoading = useAppSelector((state) => state.loading.isShow);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(AuthService.auth, async (firebaseUser) => {
      if (!firebaseUser) {
        dispatch(resetUser());
        return;
      }

      try {
        const user = await AuthService.queryUser(firebaseUser.uid);
        if (user) {
          dispatch(setUser(user));
        } else {
          navigate('/onboarding');
        }
      } catch {
        snackBarRef.current?.open({ type: 'error', content: t('query-user-error') });
      }
    });
    return unsubscribe;
  }, [dispatch, navigate, t]);

  return (
    <Fragment>
      <Outlet />
      <HCLoading isShow={isShowLoading} />
      <HCSnackBar ref={snackBarRef} />
    </Fragment>
  );
};

export default App;
