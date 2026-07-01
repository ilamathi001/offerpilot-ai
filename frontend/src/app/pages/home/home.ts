import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // Resume
  selectedResume!: File;
  resumeFileName = '';

  // Form
  jobDescription = '';

  // Validation
  resumeError = '';
  jobDescriptionError = '';

  // Loading
  isLoading = false;

  // AI Analysis
  matchScore = 0;

  resumeSummary = '';

  aiInsight = '';

  missingSkills: string[] = [];

  strengths: string[] = [];

  recommendations: string[] = [];

  interviewQuestions: string[] = [];

  // Mock Interview
  interviewStarted = false;

  currentQuestion = '';

  currentAnswer = '';

  questionIndex = 0;

  interviewFeedback = '';

  interviewScore = '';

  constructor(private api: Api) {}

  //-------------------------------------

  onResumeSelected(event: any): void {

    if (event.target.files.length > 0) {

      this.selectedResume = event.target.files[0];

      this.resumeFileName = this.selectedResume.name;

      this.resumeError = '';

    }

  }

  //-------------------------------------

  analyzeResume(): void {

    this.resumeError = '';

    this.jobDescriptionError = '';

    this.matchScore = 0;

    let valid = true;

    if (!this.selectedResume) {

      this.resumeError = 'Please upload your Resume.';

      valid = false;

    }

    if (!this.jobDescription.trim()) {

      this.jobDescriptionError =
        'Please enter the Job Description.';

      valid = false;

    }

    if (!valid) {

      return;

    }

    this.isLoading = true;

    const formData = new FormData();

    formData.append(
      'resume',
      this.selectedResume
    );

    formData.append(
      'jobDescription',
      this.jobDescription
    );

    this.api.analyze(formData).subscribe({

      next: (response: any) => {

        this.matchScore = response.matchScore;

        this.resumeSummary = response.resumeSummary;

        this.aiInsight = response.aiInsight;

        this.missingSkills = response.missingSkills || [];

        this.strengths = response.strengths || [];

        this.recommendations =
          response.recommendations || [];

        this.interviewQuestions =
          response.interviewQuestions || [];

        this.isLoading = false;

      },

      error: (error) => {

        console.error(error);

        this.isLoading = false;

      }

    });

  }

  //-------------------------------------

  startInterview(): void {

    if (this.interviewQuestions.length === 0) {

      return;

    }

    this.interviewStarted = true;

    this.questionIndex = 0;

    this.currentQuestion =
      this.interviewQuestions[0];

    this.currentAnswer = '';

    this.interviewFeedback = '';

    this.interviewScore = '';

  }

  //-------------------------------------

  submitAnswer(): void {

    if (!this.currentAnswer.trim()) {

      return;

    }

    this.interviewScore = '8 / 10';

    this.interviewFeedback =
      'Good answer. Try adding more technical depth, explain your approach clearly, and support your answer with real-world examples.';

  }

  //-------------------------------------

  nextQuestion(): void {

    this.questionIndex++;

    this.currentAnswer = '';

    this.interviewFeedback = '';

    this.interviewScore = '';

    if (
      this.questionIndex <
      this.interviewQuestions.length
    ) {

      this.currentQuestion =
        this.interviewQuestions[
          this.questionIndex
        ];

    } else {

      this.currentQuestion =
        '🎉 Interview Completed';

      this.interviewStarted = false;

    }

  }

}