import { Timestamp } from 'firebase/firestore';

/**
 * Expediente individual de una ejecución de una Experiencia de Aprendizaje.
 *
 * Un documento representa un único intento de un estudiante en una versión
 * concreta de una experiencia. El propietario siempre es el UID de Firebase
 * Authentication; nunca se toma de un nombre enviado por el cliente.
 *
 * Colección prevista: experienceAttempts
 * ID del documento: attemptId (generado de forma única).
 */

export type ExperienceAttemptStatus =
  | 'in_progress'
  | 'completed'
  | 'submitted'
  | 'archived';

export type ExperienceMissionStatus =
  | 'locked'
  | 'available'
  | 'in_progress'
  | 'completed';

export type ExperienceLabStatus =
  | 'locked'
  | 'available'
  | 'in_progress'
  | 'completed';

export type AssessmentAnswerValue =
  | string
  | number
  | boolean
  | null
  | AssessmentAnswerValue[]
  | { [key: string]: AssessmentAnswerValue };

/** Respuesta registrada para una pregunta o indicador de evaluación. */
export interface AssessmentResponse {
  itemId: string;
  value: AssessmentAnswerValue;
  isCorrect?: boolean;
  score?: number;
  answeredAt: Timestamp;
}

/** Resultado de un instrumento aplicado en el intento. */
export interface AssessmentSnapshot {
  instrumentId: string;
  instrumentVersion: string;
  dimensionScores: Record<string, number>;
  responses: AssessmentResponse[];
  totalScore?: number;
  completedAt: Timestamp;
}

/** Estado de una misión o reto de la experiencia. */
export interface ExperienceMissionProgress {
  missionId: string;
  status: ExperienceMissionStatus;
  attempts: number;
  score?: number;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
}

/** Estado y datos de seguimiento de un laboratorio interactivo. */
export interface ExperienceLabProgress {
  labId: string;
  status: ExperienceLabStatus;
  interactions?: Record<string, AssessmentAnswerValue>;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
}

/** Referencia a un archivo de evidencia almacenado en Firebase Storage. */
export interface ExperienceEvidenceReference {
  evidenceId: string;
  kind: 'pdf_report' | 'image' | 'document' | 'other';
  storagePath: string;
  contentType: string;
  createdAt: Timestamp;
  sizeBytes?: number;
}

/**
 * Documento persistente de un intento individual.
 *
 * studentId debe coincidir siempre con request.auth.uid en las reglas
 * de Firestore. experienceId y packageVersion fijan el contenido ejecutado.
 */
export interface StudentExperienceAttempt {
  /** UID del propietario en Firebase Authentication. */
  studentId: string;

  /** Identificador de la experiencia publicada. */
  experienceId: string;

  /** Versión inmutable del paquete ejecutado. */
  packageVersion: string;

  /** Número secuencial de intento del estudiante para esa experiencia. */
  attemptNumber: number;

  status: ExperienceAttemptStatus;

  /** Contexto académico mínimo, sin datos sensibles innecesarios. */
  academicContext?: {
    institutionId?: string;
    grade?: string;
    subject?: string;
    academicPeriod?: string;
    assignedBy?: string;
  };

  diagnostic?: AssessmentSnapshot;
  missions: ExperienceMissionProgress[];
  laboratories: ExperienceLabProgress[];
  finalAssessment?: AssessmentSnapshot;

  /** Indicadores agregados calculados a partir de la evidencia del intento. */
  progress: {
    completedMissions: number;
    totalMissions: number;
    completedLaboratories: number;
    totalLaboratories: number;
    percentage: number;
  };

  evidences: ExperienceEvidenceReference[];

  startedAt: Timestamp;
  updatedAt: Timestamp;
  completedAt?: Timestamp;
  submittedAt?: Timestamp;

  /** Versión del esquema de datos, independiente de la versión del paquete. */
  schemaVersion: 1;
}

/** Modelo de lectura: incluye el ID del documento Firestore. */
export interface StudentExperienceAttemptWithId
  extends StudentExperienceAttempt {
  attemptId: string;
  /** Solo existe en IndexedDB hasta completar la sincronización inicial. */
  localOnly?: boolean;
}

/**
 * Datos permitidos al crear un intento desde el cliente.
 * El servicio obtendrá studentId desde auth.currentUser.uid, no desde el input.
 */
export type CreateStudentExperienceAttemptInput = Pick<
  StudentExperienceAttempt,
  'experienceId' | 'packageVersion'
> & {
  academicContext?: StudentExperienceAttempt['academicContext'];
};

/** Campos mutables durante el desarrollo del intento. */
export type UpdateStudentExperienceAttemptInput = Partial<
  Pick<
    StudentExperienceAttempt,
    | 'status'
    | 'diagnostic'
    | 'missions'
    | 'laboratories'
    | 'finalAssessment'
    | 'progress'
    | 'evidences'
    | 'completedAt'
    | 'submittedAt'
  >
>;
