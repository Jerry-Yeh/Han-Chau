import {
  collection,
  addDoc,
  doc,
  updateDoc,
  getDoc,
} from 'firebase/firestore';

import api from './api';
import FirebaseService from './firebase';
import { UPPERLOWERCORE, MODALITY, MUSCLES } from '~/enums/exercise';
import { upperLowerCore, modality, muscles } from '~/static/exercise/dataType';
import { store } from '~/store';
import { getLanguage } from '~/store/features/language';
import { exerciseList, Exercise } from '~/static/exercise/data';
import { getPlanChallenge } from '~/services/formula';

import type { WorkoutPlan } from '~/pages/WorkoutPlan/interface';

/** Workout plan */
export interface WorkoutPlanTemplateExercise {
  id: string;
  exerciseId: number;
  sets: number;
  reps: number;
}

/** A Plan Exercise as sent to the backend, which generates its id. */
export type PlanExerciseInput = Omit<WorkoutPlanTemplateExercise, 'id'>;

export interface WorkoutPlanTemplate {
  id?: string;
  name: string;
  exerciseList: WorkoutPlanTemplateExercise[];
}

export type CompleteExercise = WorkoutPlanTemplateExercise & Omit<Exercise, 'id'>;

export interface WorkoutRecordExerciseSetData {
  id: string;
  reps: number;
  weight: number;
}

export interface WorkoutRecordExerciseData {
  id: number;
  exerciseId: number;
  sets: WorkoutRecordExerciseSetData[];
}

export interface WorkoutRecord {
  id?: string;
  userId: string;
  planId: string;
  note: string;
  time: string;
  exerciseList: WorkoutRecordExerciseData[];
}

export default class ExerciseService {
  static async getExercises(): Promise<Exercise[]> {
    const { data } = await api.get('/api/exercises');
    return data;
  }

  // static async addPlan(workoutPlan: WorkoutPlanTemplate): Promise<string> {
  //   return await addDoc(collection(FirebaseService.db, 'workoutPlans'), workoutPlan).then(
  //     (response) => {
  //       return response.id;
  //     },
  //   );
  // }

  static async addPlan(workoutPlan: {
    name: string;
    exerciseList: PlanExerciseInput[];
  }): Promise<string> {
    const { data } = await api.post('/api/workout-plans', workoutPlan);
    return data.id;
  }

  static async queryPlanList(): Promise<WorkoutPlanTemplate[]> {
    const { data } = await api.get('/api/workout-plans');
    return data.data;
  }

  static async queryPlan(planId: string): Promise<WorkoutPlanTemplate> {
    const { data } = await api.get(`/api/workout-plans/${planId}`);
    return data;
  }

  static async deletePlan(planId: string): Promise<void> {
    await api.delete(`/api/workout-plans/${planId}`);
  }

  static async updatePlan(
    planId: string,
    changes: { name?: string; exerciseList?: PlanExerciseInput[] },
  ): Promise<WorkoutPlan> {
    const { data } = await api.patch(`/api/workout-plans/${planId}`, changes);
    return this.transPlanFromRawData(data);
  }

  static getPlanUpperLowerCoreText(upperLowerCoreList: UPPERLOWERCORE[]) {
    const state = store.getState();
    const language = getLanguage(state);

    return upperLowerCoreList.map((id) => upperLowerCore[id][language]).join('/');
  }

  static getPlanModalityText(modalityList: MODALITY[]) {
    const state = store.getState();
    const language = getLanguage(state);

    return modalityList.map((id) => modality[id][language]).join('/');
  }

  static getExerciseMusclesText(muscleList: Array<MUSCLES>) {
    const state = store.getState();
    const language = getLanguage(state);

    return muscleList.map((id) => muscles[id][language]).join('/');
  }

  static transExerciseFromRawData(data: WorkoutPlanTemplateExercise): CompleteExercise {
    const exerciseData = exerciseList.find(
      (exerciseData) => exerciseData.id === data.exerciseId,
    ) as Exercise;

    return { ...exerciseData, ...data };
  }

  static calculatePlan(exerciseList: CompleteExercise[]) {
    return {
      challenge: getPlanChallenge(exerciseList),
      upperLowerCoreList: exerciseList.reduce((acc: UPPERLOWERCORE[], cur) => {
        if (!acc.includes(cur.upperLowerCore)) {
          acc.push(cur.upperLowerCore);
        }
        return acc;
      }, []),
      modalityList: exerciseList.reduce((acc: MODALITY[], cur) => {
        if (!acc.includes(cur.modality)) {
          acc.push(cur.modality);
        }
        return acc;
      }, []),
    };
  }

  static transPlanFromRawData(data: WorkoutPlanTemplate): WorkoutPlan {
    /**
     * Translating database data types to match UI requirements.
     *
     * result: Get raw data from the exercises.
     * return: Calculate other data of the plan.
     */
    const { id, ...rest } = {
      ...data,
      exerciseList: data.exerciseList.map((exercise) => this.transExerciseFromRawData(exercise)),
    };

    return {
      id: id as string,
      ...rest,
      ...this.calculatePlan(rest.exerciseList),
    };
  }

  static transExerciseToRawData(exercise: CompleteExercise): PlanExerciseInput {
    const { exerciseId, sets, reps } = exercise;

    return { exerciseId, sets, reps };
  }

  static getExerciseImageUrl(imageName: string): string {
    return `https://storage.cloud.google.com/${import.meta.env.VITE_STORAGE_BUCKET
      }/exercise/${imageName}`;
  }

  /** Record */
  static async addRecord(record: WorkoutRecord) {
    return await addDoc(collection(FirebaseService.db, 'records'), record).then((response) => {
      return response.id;
    });
  }

  static async updateRecord(id: string, record: Partial<WorkoutRecord>) {
    return await updateDoc(doc(FirebaseService.db, 'records', id), record);
  }

  static async getRecord(id: string): Promise<WorkoutRecord> {
    const snapshot = await getDoc(doc(FirebaseService.db, 'records', id));

    return { id, ...snapshot.data() } as WorkoutRecord;
  }

  static addExerciseToRecord() { }

  static editExerciseInRecord() { }

  static deleteExerciseInRecord() { }
}
