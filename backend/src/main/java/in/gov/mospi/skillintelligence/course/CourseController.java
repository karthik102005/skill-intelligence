package in.gov.mospi.skillintelligence.course;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping("/api/v1/courses")
    public ResponseEntity<List<CourseService.CourseDto>> listCourses() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(courseService.listPublishedCoursesForLearner(user));
    }

    @GetMapping("/api/v1/courses/{id}")
    public ResponseEntity<CourseService.CourseDto> getCourse(@PathVariable Long id) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(courseService.getPublishedCourseForLearner(id, user));
    }

    @PostMapping("/api/v1/courses/{id}/path")
    public ResponseEntity<CourseService.CourseDto> togglePath(
            @PathVariable Long id,
            @Valid @RequestBody PathRequest request
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(courseService.togglePath(id, request.inPath(), user));
    }

    @PutMapping("/api/v1/courses/{id}/progress")
    public ResponseEntity<CourseService.CourseDto> updateProgress(
            @PathVariable Long id,
            @Valid @RequestBody ProgressRequest request
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(courseService.updateModuleProgress(id, request.completedModules(), user));
    }

    @GetMapping("/api/v1/admin/courses")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<List<CourseService.CourseDto>> listAdminCourses() {
        return ResponseEntity.ok(courseService.listAllCoursesForAdmin());
    }

    @PostMapping("/api/v1/admin/courses")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<CourseService.CourseDto> createCourse(
            @Valid @RequestBody CourseService.CreateCourseRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.createCourse(request, actor.userId()));
    }

    @PatchMapping("/api/v1/admin/courses/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<CourseService.CourseDto> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(courseService.updateCourseStatus(id, request.status(), actor.userId()));
    }

    public record PathRequest(boolean inPath) {}
    public record ProgressRequest(@NotNull List<Integer> completedModules) {}
    public record StatusRequest(@NotBlank String status) {}
}
