import { create } from "zustand";
import { currentAccount, logout } from "../utils/Auth_Client";
import { updateStudentProfile } from "../api/studentApi";

const guest = { user: null, profile: null, registrationPending: false };
let request;
let pending;

function cancelInitialization() {
  request?.abort();
  request = undefined;
  pending = undefined;
}

// Preserve references on background checks so profile forms don't reload mid-edit.
function retainEqual(previous, next) {
  return JSON.stringify(previous) === JSON.stringify(next) ? previous : next;
}

const useUserStore = create((set, get) => ({
  ...guest,
  loading: true,

  initializeUser: ({ fresh = false } = {}) => {
    if (fresh) {
      cancelInitialization();
      set({ ...guest, loading: true });
    }
    if (pending) return pending;

    const controller = new AbortController();
    request = controller;
    pending = currentAccount(controller.signal)
      .then(account => {
        if (controller.signal.aborted) return { success: false };
        if (!account) {
          set({ ...guest, loading: false });
          return { success: true, user: null };
        }
        set(state => ({
          user: retainEqual(state.user, account.user),
          profile: retainEqual(state.profile, account.profile),
          registrationPending: !account.registrationCompleted,
          loading: false,
        }));
        return { success: true, user: account.user, registrationPending: !account.registrationCompleted };
      })
      .catch(error => {
        if (controller.signal.aborted) return { success: false };
        if (error.response?.status === 401) {
          set({ ...guest, loading: false });
          return { success: true, user: null };
        }
        set({ loading: false });
        return { success: false, message: "Unable to verify your session. Please try again." };
      })
      .finally(() => {
        if (request === controller) {
          request = undefined;
          pending = undefined;
        }
      });
    return pending;
  },

  updateProfile: async updatedData => {
    const { user, profile } = get();
    if (!user || profile?.role !== "student") return;
    await updateStudentProfile(user.id, updatedData);
    if (get().user?.id === user.id) {
      cancelInitialization();
      await get().initializeUser();
    }
  },

  setUser: (user, profile) => {
    cancelInitialization();
    set({ user, profile, loading: false, registrationPending: Boolean(user && !profile) });
  },

  clearUser: () => {
    cancelInitialization();
    set({ ...guest, loading: false });
  },

  signOut: async () => {
    cancelInitialization();
    const result = await logout();
    if (result.success) get().clearUser();
    return result;
  },
}));

export default useUserStore;
