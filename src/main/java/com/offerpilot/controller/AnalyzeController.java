package com.offerpilot.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.offerpilot.dto.AnalyzeResponse;
import com.offerpilot.service.PdfService;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class AnalyzeController {

    private final PdfService pdfService;

    public AnalyzeController(PdfService pdfService) {
        this.pdfService = pdfService;
    }

    @PostMapping(
    	    value = "/api/analyze",
    	    consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    	public AnalyzeResponse analyze(

    			@RequestParam("resume") MultipartFile resume,
    			@RequestParam("jobDescription") String jobDescription) {

        if (resume == null || resume.isEmpty()) {
            throw new RuntimeException("Please upload your resume.");
        }

        if (jobDescription == null || jobDescription.isBlank()) {
            throw new RuntimeException("Please enter Job Description.");
        }

        // Extract resume text
        String resumeText = pdfService.extractText(resume);

        System.out.println("========== RESUME ==========");
        System.out.println(resumeText);
        System.out.println("============================");

        String resumeLower = resumeText.toLowerCase();
        String jdLower = jobDescription.toLowerCase();

        String[] skills = {
                "java",
                "spring",
                "spring boot",
                "angular",
                "mysql",
                "docker",
                "kubernetes",
                "microservices",
                "aws",
                "git",
                "rest",
                "hibernate"
        };

        int totalSkills = 0;
        int matchedSkills = 0;

        java.util.List<String> missingSkills = new java.util.ArrayList<>();

        for (String skill : skills) {

            if (jdLower.contains(skill)) {

                totalSkills++;

                if (resumeLower.contains(skill)) {
                    matchedSkills++;
                } else {
                    missingSkills.add(skill.substring(0, 1).toUpperCase() + skill.substring(1));
                }
            }

        }

        int score;

        if (totalSkills == 0) {
            score = 80;
        } else {
            score = (matchedSkills * 100) / totalSkills;
        }

        AnalyzeResponse response = new AnalyzeResponse();

        response.setMatchScore(score);

        response.setMissingSkills(missingSkills);

        java.util.List<String> questions = new java.util.ArrayList<>();

        questions.add("Tell me about yourself.");

        if (jdLower.contains("java"))
            questions.add("What are the features of Java 21?");

        if (jdLower.contains("spring"))
            questions.add("Explain Dependency Injection in Spring Boot.");

        if (jdLower.contains("angular"))
            questions.add("What is Lazy Loading in Angular?");

        if (jdLower.contains("docker"))
            questions.add("How do you containerize a Spring Boot application?");

        if (jdLower.contains("mysql"))
            questions.add("Explain SQL Joins with examples.");

        questions.add("Why should we hire you?");
        questions.add("Describe a challenging project you worked on.");

        response.setInterviewQuestions(questions);
        response.setResumeSummary(
                "Experienced Software Engineer with Java, Spring Boot and Angular development experience."
        );

        response.setAiInsight(
                "Your resume is a good match for this role. Improving the missing skills will significantly increase your chances of getting shortlisted."
        );

        response.setStrengths(
                java.util.Arrays.asList(
                        "Java",
                        "Spring Boot",
                        "Angular",
                        "REST API",
                        "MySQL"
                )
        );

        response.setRecommendations(
                java.util.Arrays.asList(
                        "Learn Docker",
                        "Learn Kubernetes",
                        "Practice System Design",
                        "Improve DSA",
                        "Build one cloud-deployed project"
                )
        );

        return response;
    }
}